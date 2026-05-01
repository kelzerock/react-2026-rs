import React from 'react';
import SearchPanel from './SearchPanel';
import CardList from './CardList';
import { API_KEY } from '../costant/api';
import { ResponseSchema } from '../scheme/scheme';
import {
  ItemExhibitionType,
  NavigationType,
  ResponseType,
} from '../type/types';
import { fetchData } from '../fetch/fetchData';
import { handlerLocalStorage } from '../fetch/handlerLocalStorage';

type State = {
  navigation: NavigationType;
  items: ItemExhibitionType[];
  search: string;
};
class Main extends React.Component {
  state: State = {
    search: '',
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
  };

  async componentDidMount(): Promise<void> {
    const search = handlerLocalStorage.getItem('search');
    const lastSearch = search || this.state.search;
    const params = new URLSearchParams({
      apikey: API_KEY,
      title: lastSearch,
      fields: 'images, colors, title, culture, dated, technique, people',
      page: this.state.navigation.page.toString(),
    });

    this.setState({ search: lastSearch });

    this.setNewDataToState(params)();
  }

  handleSearch = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const search = formData.get('search') as string;
    console.log(search);
    handlerLocalStorage.setItem('search', search);
    this.setState({ search });
  };

  setNewDataToState = (params: URLSearchParams) => async () => {
    const data = await fetchData(params);
    console.log({ data });
    if (data) {
      const dataValidated: ResponseType = ResponseSchema.parse(data);
      this.setState({
        navigation: dataValidated.info,
        items: dataValidated.records,
      });
    }
  };

  componentDidUpdate(
    prevProps: Readonly<State>,
    prevState: Readonly<State>
  ): void {
    if (prevState.search !== this.state.search) {
      const params = new URLSearchParams({
        apikey: API_KEY,
        title: this.state.search,
        fields: 'images, colors, title, culture, dated, technique, people',
      });
      this.setNewDataToState(params)();
    }
  }

  render() {
    return (
      <main
        id="main"
        className="flex-1 p-4 border-4 border-gray-500 rounded-sm"
      >
        <form onSubmit={this.handleSearch}>
          <SearchPanel initialSearch={this.state.search} />
        </form>
        <CardList items={this.state.items} />
      </main>
    );
  }
}

export default Main;
