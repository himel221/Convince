import React from 'react';
import Shell from '../concern/Shell.jsx';
import { ZIPPER } from '../concern/companies.js';

// Convince Zipper & Accessories header + footer (shared Shell, zipper config)
const Base2 = (props) => <Shell company={ZIPPER} {...props} />;

export default Base2;
