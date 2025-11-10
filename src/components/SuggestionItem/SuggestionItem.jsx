import React from "react";
import styles from "./SuggestionItem.module.css";

const getCityFlag = (cityName) => {
  const cityMap = {
    "New York": "🗽",
    Chicago: "🏙️",
    "Los Angeles": "🌴",
    Miami: "☀️",
  };
  return cityMap[cityName] ? cityMap[cityName] : "📍";
};

const getHighlightedText = (cityName, inputValue) => {
  const startIndex = cityName.indexOf(inputValue);

  return startIndex === -1 ? (
    cityName
  ) : (
    <>
      {cityName.substring(0, startIndex)}
      <span className={styles.highlightedText}>
        {cityName.substring(startIndex, startIndex + inputValue.length)}
      </span>
      {cityName.substring(startIndex + inputValue.length)}
    </>
  );
};

const SuggestionItem = ({
  city,
  inputValue,
  isActive,
  onClickHandler,
  index,
}) => {
  const isItemSelected = isActive ? styles.active : "";
  const flagIcon = getCityFlag(city);

  return (
    <li
      id={`suggestion-${index}`}
      role="option"
      aria-selected={isActive}
      className={`${styles.suggestionItem} ${isItemSelected}`}
      onClick={() => onClickHandler(city)}
    >
      <span>{getHighlightedText(city, inputValue)}</span>
      <span className={styles.flagIcon} aria-hidden="true">
        {flagIcon}
      </span>
    </li>
  );
};

export default SuggestionItem;
