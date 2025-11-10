import React from 'react';
import SuggestionItem from '../SuggestionItem/SuggestionItem';
import styles from './SuggestionsDropdown.module.css';

const SuggestionsDropdown = ({ suggestions, inputValue, isOpen, activeIndex, onItemSelect }) => {
    const isVisible = suggestions.length > 0 && isOpen ? styles.visible : '';

    return (
        <div 
            className={`${styles.dropdownContainer} ${isVisible}`}
            id="suggestions-list"
            role="listbox"
        >
            {suggestions.length > 0 ? (
                <ul className={styles.suggestionsList}>
                    {suggestions.map((city, index) => (
                        <SuggestionItem
                            key={city}
                            city={city}
                            inputValue={inputValue}
                            isActive={index === activeIndex}
                            onClickHandler={onItemSelect}
                            index={index}
                        />
                    ))}
                </ul>
            ) : (
                <div className={styles.noResults}>
                    No case-sensitive matches found Try another city or spelling..
                </div>
            )}
        </div>
    );
};

export default SuggestionsDropdown;