import React, { useEffect, useRef } from 'react';
import ScreenTemplate from './ScreenTemplate';

const JitsiMeetScreen = ({ appointment, onCallEnd, userName, t }) => {
    const jitsiContainerRef = useRef(null);
    const jitsiApiRef = useRef(null);

    useEffect(() => {
        if (jitsiContainerRef.current && !jitsiApiRef.current) {
            const domain = 'meet.jit.si';
            const options = {
                roomName: appointment.google_meet_link,
                width: '100%',
                height: '100%',
                parentNode: jitsiContainerRef.current,
                configOverwrite: { prejoinPageEnabled: false },
                interfaceConfigOverwrite: { TOOLBAR_BUTTONS: ['microphone', 'camera', 'hangup'] },
                userInfo: { displayName: userName }
            };
            jitsiApiRef.current = new window.JitsiMeetExternalAPI(domain, options);

            jitsiApiRef.current.addEventListener('videoConferenceLeft', () => {
                onCallEnd();
            });
        }

        return () => {
            if (jitsiApiRef.current) {
                jitsiApiRef.current.dispose();
                jitsiApiRef.current = null;
            }
        };
    }, [appointment.google_meet_link, userName, onCallEnd]);

    return (
        <ScreenTemplate title={`Call with ${appointment.doctors.name}`} onBack={onCallEnd}>
            <div ref={jitsiContainerRef} style={{flex: 1, height: '100%', width: '100%'}}></div>
        </ScreenTemplate>
    );
};

export default JitsiMeetScreen;

