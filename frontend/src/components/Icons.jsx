import React from 'react';

const Icon = ({ size, base64_svg, alt }) => (
    <img src={`data:image/svg+xml;base64,${base64_svg}`} style={{ width: size, height: size }} alt={alt} />
);

export const UserIcon = (props) => <Icon {...props} alt="User Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xOSAyMXYtMmMwLTIuMi0zLjEzLTQtNy00cy03IDEuOC03IDR2MiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iNyIgcj0iNCIvPjwvc3ZnPg==" />;

export const HealthRecordIcon = (props) => <Icon {...props} alt="Health Record Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNC41IDJIMi41QzEuNDUgMiAuNSAyLjkgLjUgNHYxNmMwIDEuMS45NSAyIDIuMDIgMmgxNC45NmMxLjA3IDAgMS45OC0uOSAyLTIuMDFWNy41WiIvPjxwYXRoIGQ9Ik0xNCAyVjhoNiIvPjxwYXRoIGQ9Ik0xMiAxOHYtNiIvPjxwYXRoIGQ9Ik05IDE1bDMgMyAzLTMiLz48L3N2Zz4=" />;

export const CalendarIcon = (props) => <Icon {...props} alt="Calendar Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiIHJ5PSIyIi8+PGxpbmUgeDE9IjE2IiB5MT0iMiIgeDI9IjE2IiB5Mj0iNiIvPjxsaW5lIHgxPSI4IiB5MT0iMiIgeDI9IjgiIHkyPSI2Ii8+PGxpbmUgeDE9IjMiIHkxPSIxMCIgeDI9IjIxIiB5Mj0iMTAiLz48L3N2Zz4=" />;

export const BellIcon = (props) => <Icon {...props} alt="Alert Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02IDhBTYgNiAwIDEgMCAxOCAzIFY4YTYgNiAwIDEgMCAtMTIgMHYwWm02IDR2NG0tNCAwdjRjMCAyLjggMi41IDUgNS41IDVoMUMxNi41IDIxIDE5IDE4LjggMTkgMTZ2LTRoLTQiLz48cGF0aCBkPSJtMiAyaDEuNSIvPjxwYXRoIGQ9Im0xOS41IDJoMS41Ii8+PC9zdmc+" />;

export const SyringeIcon = (props) => <Icon {...props} alt="Syringe Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Im0xOCA2aDIiLz48cGF0aCBkPSJtMTMgMTNoMyIvPjxwYXRoIGQ9Im02LjUgNi41bC0zLjUgMy41bDExIDExbDMuNS0zLjUiLz48cGF0aCBkPSJtOCA4bDQgNCIvPjxwYXRoIGQ9Im0xNC41IDMuNWw2IDYiLz48cGF0aCBkPSJtMiAyMiA2LTYiLz48L3N2Zz4=" />;

export const ClinicIcon = (props) => <Icon {...props} alt="Clinic Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMiAxMy40NWE0LjUgNC41IDAgMSAwIDAtOSw0LjUgNC41IDAgMCAwIDAgOXoiLz48cGF0aCBkPSJNMjEgMTB2MmMwIDQtNi4wMiA3LTkgN3MtOS0zLTktN3YtMmMzLjI5LjgyIDYuNTIgMS4yNSA5IDEuMjUgMi41IDAgNS43NS0uNDUgOS0xLjI1elYxMnoiLz48cGF0aCBkPSJNMjEgNnYyYzAgMS4xLS45IDItMiAyaC0ybTYtNGgxLjVjMS40IDAgMi41IDEuMSAyLjUgMi41VjhhMi41IDIuNSAwIDAgMS01IDBoMS41Ii8+PHBhdGggZD0iTTMgNmgybTIgMGgtMi41QzMuNjUgNiAyLjUgNy4xIDIuNSA4LjVWMTAuNSIvPjwvc3ZnPg==" />;

export const AiIcon = (props) => <Icon {...props} alt="AI Symptom Check Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMiA4VjZoMmMxLjEgMCAyLS45IDItMlYyYzAtMS4xLS45LTItMi0ySDhjLTEuMSAwLTItLjktMi0ydjJjMC AxLjEuOSAyIDIgMmgzbS00IDJoNG01IDJoMi41YzEuNCAwIDIuNSAxLjEgMi41IDIuNVMxOS45IDE3IDE4LjUgMTdINW0xNCAwaDJtLTIgMmgtMiIvPjxwYXRoIGQ9Ik0xMiAxM2gtMnYtMmgyIi8+PHBhdGggZD0iTTcgOGgyTTcgMTFoMiIvPjxwYXRoIGQ9Ik0xNiA4aC0yIi8+PHBhdGggZD0iTTE2IDExaC0yIi8+PC9zdmc+" />;

export const MicIcon = ({ color = 'currentColor', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10a7 7 0 0 1-7 7m-7-7a7 7 0 0 1 14-.06"/>
        <line x1="12" y1="17" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
);

export const SendIcon = ({ color = 'currentColor', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="22" y1="2" x2="11" y2="13"/>
        <polygon points="22 2 2 15 9 9 2 22"/>
    </svg>
);

export const MedicineIcon = (props) => <Icon {...props} alt="Medicine Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMCAzSDhhMiAyIDAgMCAwLTIgMnYxNGMwIDEuMS45IDIgMiAyaDhhMiAyIDAgMCAwIDItMlY1SDIiLz48cGF0aCBkPSJtMTYgMmwtNCA0Ii8+PHBhdGggZD0ibTEyIDl2NiIvPjxwYXRoIGQ9Im05IDEyaDYiLz48L3N2Zz4=" />;

