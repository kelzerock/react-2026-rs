import React from 'react';
import SearchPanel from './SearchPanel';
import CardList from './CardList';
import { API_KEY } from '../costant/api';
import { ResponseSchema } from '../scheme/scheme';
import { fetchData } from '../fetch/fetchData';
import { handlerLocalStorage } from '../fetch/handlerLocalStorage';
import Spiner from './Spiner';
class Main extends React.Component {
  state = {
    search: '',
    searchPage: 1,
    navigation: {
      totalrecordsperquery: 0,
      totalrecords: 0,
      pages: 0,
      page: 1,
      next: null,
      prev: null,
      responsetime: '',
    },
    items: [],
    isLoading: false,
    error: null,
    simulateError: false,
  };
  async componentDidMount() {
    const search = handlerLocalStorage.getItem('search');
    const lastSearch = search || this.state.search;
    const params = new URLSearchParams({
      apikey: this.state.simulateError ? API_KEY + '1' : API_KEY,
      title: lastSearch,
      fields: 'images, colors, title, culture, dated, technique, people',
      page: this.state.navigation.page?.toString() || '1',
    });
    this.setState({ search: lastSearch });
    this.setNewDataToState(params)();
  }
  handleSearch = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const search = formData.get('search');
    console.log(search);
    if (search.trim() !== this.state.search) {
      handlerLocalStorage.setItem('search', search);
      this.setState({ search });
    }
  };
  setNewDataToState = (params) => async () => {
    try {
      this.setState({ isLoading: true, error: null });
      const data = await fetchData(params);
      console.log({ data });
      if (data) {
        const dataValidated = ResponseSchema.parse(data);
        this.setState({
          navigation: dataValidated.info,
          items: dataValidated.records,
        });
      }
    } catch (error) {
      this.setState({
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      this.setState({ isLoading: false });
    }
  };
  handleSearchPage = (page) => {
    this.setState({ searchPage: page });
  };
  componentDidUpdate(prevProps, prevState) {
    if (
      prevState.search !== this.state.search ||
      prevState.searchPage !== this.state.searchPage ||
      prevState.simulateError !== this.state.simulateError
    ) {
      let page = this.state.searchPage;
      if (this.state.search !== prevState.search) {
        page = 1;
      }
      const params = new URLSearchParams({
        apikey: this.state.simulateError ? API_KEY + '1' : API_KEY,
        title: this.state.search,
        page: page.toString(),
      });
      this.setNewDataToState(params)();
    }
  }
  render() {
    return (
      <main
        id="main"
        className="flex flex-col p-4 border-4 border-gray-500 rounded-sm gap-2"
      >
        <form onSubmit={this.handleSearch}>
          <SearchPanel initialSearch={this.state.search} />
          <label
            htmlFor="simulateError"
            className=" inline-flex items-center gap-2 p-1 border border-gray-300 bg-gray-300 text-gray-500 rounded-sm mt-2"
          >
            Simulate error Request
            <input
              type="checkbox"
              id="simulateError"
              name="simulateError"
              checked={this.state.simulateError}
              onChange={(event) =>
                this.setState({ simulateError: event.target.checked })
              }
            />
          </label>
        </form>
        {this.state.error && (
          <div className="flex flex-col gap-2 p-2 bg-red-300 rounded-sm">
            <span>Error: {this.state.error}</span>
          </div>
        )}
        {this.state.items.length > 0 &&
          !this.state.isLoading &&
          !this.state.error && (
            <div className="flex flex-col gap-2 p-2 bg-gray-300 rounded-sm">
              <span>
                What are you looking for:{' '}
                <span className="font-bold">{this.state.search}</span>
              </span>
              <span>Total records: {this.state.navigation.totalrecords}</span>
              <span>Total pages: {this.state.navigation.pages}</span>
              <div className="flex items-center">
                {this.state.navigation.prev && (
                  <button
                    onClick={() =>
                      this.handleSearchPage(
                        this.state.navigation.page
                          ? this.state.navigation.page - 1
                          : 1
                      )
                    }
                    className="bg-blue-500 text-white rounded-l-sm px-2 py-1 border border-blue-100 hover:bg-blue-600 transition-all duration-300 cursor-pointer"
                  >
                    Prev (
                    {this.state.navigation.page
                      ? this.state.navigation.page - 1
                      : 1}
                    )
                  </button>
                )}
                <span className="bg-blue-300 text-gray-500 px-2 py-1 border border-blue-100">
                  Page: {this.state.navigation.page}
                </span>
                {this.state.navigation.next && (
                  <button
                    onClick={() =>
                      this.handleSearchPage(
                        this.state.navigation.page
                          ? this.state.navigation.page + 1
                          : 1
                      )
                    }
                    className="bg-blue-500 text-white rounded-r-sm px-2 py-1 border border-blue-100 hover:bg-blue-600 transition-all duration-300 cursor-pointer"
                  >
                    Next (
                    {this.state.navigation.page
                      ? this.state.navigation.page + 1
                      : 1}
                    )
                  </button>
                )}
              </div>
            </div>
          )}
        {this.state.isLoading ? (
          <Spiner />
        ) : (
          !this.state.error && <CardList items={this.state.items} />
        )}
      </main>
    );
  }
}
export default Main;
