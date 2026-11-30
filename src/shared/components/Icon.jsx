import React from 'react';

const Icon = ({ size, base64_svg, alt }) => (<img src={`data:image/svg+xml;base64,${base64_svg}`} style={{ width: size, height: size }} alt={alt} />);

export { Icon };
