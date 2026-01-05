import React, { useState, useEffect, useRef, useCallback } from 'react';
import { styles } from '../utils/styles';
import { doctorList, bodyPartsMap, symptomTree, langCodeMap } from '../utils/aiData';
import { MicIcon, SendIcon } from './Icons';
import ScreenTemplate from './ScreenTemplate';

const AISymptomCheckerScreen = ({ t, onBack, lang, setLang, onSelectSpecialization }) => {
    const [view, setView] = useState('initial'); // 'initial', 'chat', 'directSelect'
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [currentNode, setCurrentNode] = useState(null);
    
    const recognitionRef = useRef(null);
    const chatAreaRef = useRef(null);

    useEffect(() => {
        if (chatAreaRef.current) {
            chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const addMessage = useCallback((text, sender, options = []) => {
        setMessages(prev => [...prev, { text, sender, options }]);
    }, []);

    const handleSubmit = useCallback(async (e, voiceInput = '') => {
        if(e) e.preventDefault();
        const finalInput = (userInput || voiceInput).trim();
        if (!finalInput || isThinking) return;

        addMessage(finalInput, 'user');
        setUserInput('');

        setTimeout(() => {
            const lowerInput = finalInput.toLowerCase();
            const availableSymptoms = Object.keys(symptomTree[lang]);
            const matchedSymptom = availableSymptoms.find(s => lowerInput.includes(s));
            if (matchedSymptom) {
                const node = symptomTree[lang][matchedSymptom];
                setCurrentNode(node);
                const options = Object.keys(node.options).map(key => ({type: 'option', key, text: t[key.toLowerCase()] || key }));
                addMessage(node.question, 'ai', options);
                return;
            }

            const availableBodyParts = Object.keys(bodyPartsMap[lang]);
            const matchedBodyPart = availableBodyParts.find(part => lowerInput.includes(part));
            if (matchedBodyPart) {
                const doctorKey = bodyPartsMap[lang][matchedBodyPart];
                const recommendationText = t.aiBodyPartRecommendation.replace("{{bodyPart}}", matchedBodyPart).replace("{{doctor}}", doctorList[lang][doctorKey]);
                addMessage(recommendationText, 'ai', [{ type: 'recommendation', doctorKey, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][doctorKey]) }, { type: 'reset', text: t.aiStartOver }]);
                return;
            }
            
            getDoctorRecommendationFromAI(finalInput);
        }, 500);

    }, [userInput, isThinking, t, lang, addMessage]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = langCodeMap[lang];
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);
            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setUserInput(transcript);
                // Automatically submit after voice input
                handleSubmit(null, transcript);
            };
            recognitionRef.current = recognition;
        }
    }, [lang, handleSubmit]);

    const startChat = useCallback(() => {
        setView('chat');
        setMessages([]);
        addMessage(t.aiChatWelcome, 'ai');
    }, [t, addMessage]);

    const resetChecker = useCallback(() => {
        setView('initial');
        setMessages([]);
        setUserInput('');
        setIsThinking(false);
        setCurrentNode(null);
    }, []);

    const getDoctorRecommendationFromAI = useCallback(async (textInput) => {
        setIsThinking(true);
        addMessage(t.aiThinking, 'ai');

        const apiKey = "AIzaSyCkjszW2Y-GdyRMJvOveEx98I6kaQ2asJ8"; 
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
        
        const systemPrompt = `You are an expert medical triaging AI. Your task is to analyze a user's described symptom and recommend the most appropriate medical specialist from a given list. Respond ONLY with the name of the specialist from the list. Do not add any other text or explanation.`;
        const specialistList = Object.keys(doctorList.en).join(', ');
        const userQuery = `Based on the symptom "${textInput}", which of the following specialists should be consulted? List: ${specialistList}.`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error(`API error: ${response.status}`);
            const result = await response.json();
            const recommendedDoctor = result.candidates?.[0]?.content?.parts?.[0]?.text.trim();
            const doctorKey = Object.keys(doctorList.en).find(key => key.toLowerCase() === recommendedDoctor?.toLowerCase());

            if (doctorKey) {
                const recommendationText = t.aiRecommendation.replace("{{doctor}}", doctorList[lang][doctorKey]);
                addMessage(recommendationText, 'ai', [{ type: 'recommendation', doctorKey, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][doctorKey]) }, {type: 'reset', text: t.aiStartOver}]);
            } else {
                throw new Error("Unrecognized specialist returned.");
            }
        } catch (error) {
            console.error("AI recommendation failed:", error);
            addMessage(t.aiSymptomNotFound, 'ai', [{type: 'reset', text: t.aiStartOver}]);
        } finally {
            setIsThinking(false);
        }
    }, [t, lang, addMessage]);


    const handleOptionClick = (option) => {
        if (option.type === 'reset') {
            resetChecker();
            return;
        }
        if(option.type === 'recommendation') {
            onSelectSpecialization(option.doctorKey);
            return;
        }

        addMessage(option.text, 'user');
        const nextNode = currentNode.options[option.key];
        setCurrentNode(nextNode);

        setTimeout(() => {
            if (nextNode.doctor) {
                 addMessage(nextNode.recommendation, 'ai', [{ type: 'recommendation', doctorKey: nextNode.doctor, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][nextNode.doctor]) }, { type: 'reset', text: t.aiStartOver }]);
            } else {
                const options = Object.keys(nextNode.options).map(key => ({ type: 'option', key, text: t[key.toLowerCase()] || key }));
                addMessage(nextNode.question, 'ai', options);
            }
        }, 500);
    };
    
    const toggleVoice = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
        }
    };

    const renderContent = () => {
        switch (view) {
            case 'initial':
                return (
                    <div style={styles.aiCenteredContent}>
                        <h2 style={{ fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: '8px', textAlign: 'center' }}>{t.aiWelcomeTitle}</h2>
                        <p style={{ color: '#666', marginBottom: '32px', textAlign: 'center' }}>{t.aiWelcomeSubtitle}</p>
                        <button style={styles.aiInitialChoiceButton} onClick={startChat}>{t.aiSymptomsBtn}</button>
                        <button style={{...styles.aiInitialChoiceButton, backgroundColor: '#e5e7eb', color: '#1f2937'}} onClick={() => setView('directSelect')}>{t.aiDoctorBtn}</button>
                    </div>
                );
            case 'directSelect':
                 return (
                    <div style={{padding: '20px'}}>
                        <h2 style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: '16px', textAlign: 'center' }}>{t.aiDirectSelectionTitle}</h2>
                        <div style={styles.aiDoctorGrid}>
                            {Object.keys(doctorList.en).map(key => (
                                <button key={key} style={styles.aiDoctorButton} onClick={() => onSelectSpecialization(key)}>
                                    {doctorList[lang][key]}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'chat':
                const lastMessage = messages[messages.length - 1];
                const showOptions = lastMessage?.options?.length > 0;
                return (
                    <>
                        <div ref={chatAreaRef} style={styles.aiChatArea}>
                          {messages.map((msg, index) => (
                               <div key={index} style={{...styles.aiBubble, ...(msg.sender === 'user' ? styles.aiBubbleUser : styles.aiBubbleAi)}}>
                                   {msg.text}
                               </div>
                           ))}
                        </div>
                        <div style={styles.aiInputWrapper}>
                            {showOptions ? (
                                <div style={styles.aiOptionsContainer}>
                                    {lastMessage.options.map((opt, i) => (
                                        <button key={i} style={opt.type === 'recommendation' ? styles.aiRecommendButton : styles.aiOptionButton} onClick={() => handleOptionClick(opt)}>
                                            {opt.text}
                                        </button>
                                    ))}
                                </div>
                            ) : !isThinking ? (
                                <>
                                 <div style={styles.aiDisclaimer}>{t.aiDisclaimer}</div>
                                 <form onSubmit={handleSubmit} style={styles.aiInputContainer}>
                                     <input type="text" value={userInput} onChange={e => setUserInput(e.target.value)} style={styles.aiInput} placeholder={isListening ? "Listening..." : t.aiInputPlaceholder} disabled={isThinking} />
                                     {recognitionRef.current && (
                                          <button type="button" onClick={toggleVoice} style={{...styles.aiIconButton, backgroundColor: isListening ? '#ef4444' : '#fff'}}>
                                               <MicIcon color={isListening ? '#fff' : '#4b5563'}/>
                                          </button>
                                     )}
                                     <button type="submit" style={styles.aiIconButton} disabled={isThinking}>
                                         <SendIcon color="#fff"/>
                                     </button>
                                 </form>
                                </>
                            ): null}
                        </div>
                    </>
                );
        }
    };

    const languageSelector = (
        <select value={lang} onChange={e => setLang(e.target.value)} style={styles.aiLangSelector}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="pa">ਪੰਜਾਬੀ</option>
        </select>
    );

    return (
        <ScreenTemplate title={t.aiChecker} onBack={onBack} headerRight={languageSelector}>
            {renderContent()}
        </ScreenTemplate>
    );
};

export default AISymptomCheckerScreen;
