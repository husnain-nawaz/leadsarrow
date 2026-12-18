import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordInput({ leadingIcon, className = '', visibilityLabel = 'password', value, ...props }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!value) setVisible(false);
  }, [value]);

  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative">
      {leadingIcon}
      <input
        {...props}
        value={value}
        type={visible ? 'text' : 'password'}
        className={`${className} pr-10 [&::-ms-reveal]:hidden`}
      />
      <button
        type="button"
        aria-label={`${visible ? 'Hide' : 'Show'} ${visibilityLabel}`}
        onClick={() => setVisible((current) => !current)}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-slate-500 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-orange-500 dark:text-slate-400 dark:hover:text-white"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
