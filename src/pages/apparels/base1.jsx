import React from 'react';
import Shell from '../concern/Shell.jsx';
import { APPARELS } from '../concern/companies.js';

// Convince Apparels header + footer (shared Shell, apparels config)
const Base = (props) => <Shell company={APPARELS} {...props} />;

export default Base;
