import React from 'react';
class Spiner extends React.Component {
  state = {
    text: '...',
    interval: null,
  };
  componentDidMount() {
    const interval = setInterval(() => {
      this.renderText();
    }, 300);
    this.setState({ interval });
  }
  componentWillUnmount() {
    if (this.state.interval) {
      clearInterval(this.state.interval);
    }
  }
  renderText = () => {
    let text = this.state.text;
    if (text.length > 8) {
      text = '...';
    } else {
      text = text + '.';
    }
    this.setState({ text });
  };
  render() {
    return (
      <span className="flex h-full min-h-[300px] text-3xl text-center items-center justify-center">
        <span className="relative">
          Loading
          <span className="absolute right-0 translate-x-full">
            {this.state.text}
          </span>
        </span>
      </span>
    );
  }
}
export default Spiner;
