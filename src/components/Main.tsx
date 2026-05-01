import React from 'react';
import SearchPanel from './SearchPanel';
import CardList from './CardList';
import { API_KEY, API_URL } from '../costant/api';
import { ResponseSchema } from '../scheme/scheme';
import {
  ItemExhibitionType,
  NavigationType,
  ResponseType,
} from '../type/types';

type State = {
  navigation: NavigationType;
  items: ItemExhibitionType[];
};
class Main extends React.Component {
  state: State = {
    navigation: {
      totalrecordsperquery: 0,
      totalrecords: 0,
      pages: 0,
      page: 0,
      next: '',
      prev: '',
      responsetime: '',
    },
    items: [],
  };

  async componentDidMount(): Promise<void> {
    const params = new URLSearchParams({
      apikey: API_KEY,
      title: '',
      fields: 'images, colors, title, culture, dated, technique, people',
    });
    const response = await fetch(`${API_URL}object?${params.toString()}`);
    const data = await response.json();
    console.log({ data });
    const dataValidated: ResponseType = ResponseSchema.parse(data);
    this.setState({
      navigation: dataValidated.info,
      items: dataValidated.records,
    });
  }
  render() {
    return (
      <main
        id="main"
        className="flex-1 p-4 border-4 border-gray-500 rounded-sm"
      >
        <form>
          <SearchPanel />
        </form>
        <CardList items={this.state.items} />
      </main>
    );
  }
}

export default Main;
