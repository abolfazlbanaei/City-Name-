import React from 'react';
import styles from './InputField.module.css';

const InputField = ({ inputValue, onInputChange, onKeyDownHandler, inputRef, isDropdownOpen }) => {
    return (
        <div className={styles.inputContainer}>
            <input
                ref={inputRef}
                type="text"
                className={styles.inputField}
                placeholder="Type a city name... (Case-Sensitive)"
                value={inputValue}
                onChange={(event) => onInputChange(event.target.value)}
                onKeyDown={onKeyDownHandler}
                autoComplete="off"
                aria-autocomplete="list"
                aria-controls="suggestions-list"
                aria-expanded={isDropdownOpen}
            />
            <span className={styles.searchIcon} aria-hidden="true">🔍</span>
        </div>
    );
};

export default InputField;