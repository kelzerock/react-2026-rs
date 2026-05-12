import React from 'react';

type Props = {
  initialSearch: string;
};

class SearchPanel extends React.Component<Props> {
  render() {
    const { initialSearch } = this.props;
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
          defaultValue={initialSearch}
          data-testid="search-input"
        />
        <button type="submit" className="bg-blue-500 text-white rounded-sm p-2">
          Search
        </button>
      </div>
    );
  }
}

export default SearchPanel;
