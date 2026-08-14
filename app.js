import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };

    this.incrementCount = this.incrementCount.bind(this);
  }

  incrementCount() {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  }

  render() {
    return (
      <div
        style={{
          textAlign: 'center',
          marginTop: '50px',
          fontFamily: 'Arial'
        }}
      >
        <h1>Counter App</h1>

        <p>
          Current Count: <strong>{this.state.count}</strong>
        </p>

        <button
          onClick={this.incrementCount}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Increment
        </button>
      </div>
    );
  }
}

export default App;
