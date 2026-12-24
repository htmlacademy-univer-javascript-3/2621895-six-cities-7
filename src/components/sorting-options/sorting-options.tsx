import { memo } from 'react';

type SortingOptionsProps = {
  options: string[];
  activeFilter: string;
  onFilterChange: (option: string) => void;
  isOpen: boolean;
};

export const SortingOptions = memo(({
  options,
  activeFilter,
  onFilterChange,
  isOpen,
}: SortingOptionsProps) => (
  <ul className="places__options places__options--custom places__options--opened" style={{ display: isOpen ? '' : 'none' }}>
    {options.map((option) => (
      <li
        key={option}
        className={`places__option${option === activeFilter ? ' places__option--active' : ''}`}
        tabIndex={0}
        onClick={() => onFilterChange(option)}
      >
        {option}
      </li>
    ))}
  </ul>
));

SortingOptions.displayName = 'SortingOptions';
