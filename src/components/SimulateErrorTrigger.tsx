import React from 'react';

type State = {
  crash: boolean;
};

class SimulateErrorTrigger extends React.Component {
  state: State = {
    crash: false,
  };

  setCrash = () => {
    this.setState({ crash: true });
  };

  render() {
    if (this.state.crash) throw new Error('Simulated error for ErrorBoundary');
    return (
      <button
        type="button"
        onClick={this.setCrash}
        className="self-start px-3 py-1 text-sm rounded-sm bg-red-500 text-white border border-red-400 hover:bg-red-600 cursor-pointer transition-colors"
      >
        Simulate error (ErrorBoundary)
      </button>
    );
  }
}

export default SimulateErrorTrigger;
