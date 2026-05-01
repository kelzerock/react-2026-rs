import React from 'react';

class SearchPanel extends React.Component {
  state = {
    number: 0,
  };

  render() {
    return (
      <div className="flex gap-3 items-center">
        <label htmlFor="search" aria-hidden="true" className="hidden">
          Search
        </label>
        <input
          type="text"
          id="search"
          name="search"
          className="border border-gray-300 rounded-sm p-2"
        />
        <button type="submit" className="bg-blue-500 text-white rounded-sm p-2">
          Search
        </button>
      </div>
    );
  }
}

export default SearchPanel;
