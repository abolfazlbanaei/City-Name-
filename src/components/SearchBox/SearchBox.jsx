import React, { useState, useEffect, useCallback, useRef } from "react";
import InputField from "../InputField/InputFiled";
import SuggestionsDropdown from "../SuggestionsDropdown/SuggestionsDropdown";
import { getRankedSuggestions } from "../../utils/helpers";
import styles from "./SearchBox.module.css";

const DEBOUNCE_TIME_MS = 300;

const SearchBox = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputReference = useRef(null);
  useEffect(() => {
    const calculateSuggestions = () => {
      if (inputValue.length > 0) {
        const newSuggestions = getRankedSuggestions(inputValue);
        setSuggestions(newSuggestions);
        setIsOpen(newSuggestions.length > 0);
        setActiveIndex(-1);
      } else {
        setSuggestions([]);
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    const timerId = setTimeout(calculateSuggestions, DEBOUNCE_TIME_MS);

    return () => clearTimeout(timerId);
  }, [inputValue]);

  const handleInputChange = (newInputValue) => {
    setInputValue(newInputValue);
  };

  const handleItemSelect = useCallback((selectedCityName) => {
    setInputValue(selectedCityName);
    setSuggestions([]);
    setIsOpen(false);
    setActiveIndex(-1);
    inputReference.current?.focus();
  }, []);

  const handleKeyDown = (event) => {
    if (!isOpen || suggestions.length === 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        t;
        setActiveIndex(
          (previousIndex) => (previousIndex + 1) % suggestions.length
        );
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex(
          (previousIndex) =>
            (previousIndex - 1 + suggestions.length) % suggestions.length
        );
        break;
      case "Enter":
        if (activeIndex !== -1) {
          event.preventDefault();
          handleItemSelect(suggestions[activeIndex]);
        } else {
          // nothing
        }
        break;
      case "Escape":
        setIsOpen(false);
        setActiveIndex(-1);
        inputReference.current?.blur();
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const activeId = activeIndex !== -1 ? `suggestion-${activeIndex}` : "";
    inputReference.current?.setAttribute("aria-activedescendant", activeId);
  }, [activeIndex]);

  return (
    <div className={styles.searchBoxContainer}>
      <InputField
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onKeyDownHandler={handleKeyDown}
        inputRef={inputReference}
        isDropdownOpen={isOpen}
      />
      <SuggestionsDropdown
        suggestions={suggestions}
        inputValue={inputValue}
        isOpen={isOpen}
        activeIndex={activeIndex}
        onItemSelect={handleItemSelect}
      />
    </div>
  );
};

export default SearchBox;
