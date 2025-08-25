import React, { Component } from "react";

type State = {
  count: number;
};

export default class Counter extends Component<{}, State> {
  timerID: number | undefined;

  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0
    };
  }

  // Được gọi sau khi component render lần đầu
  componentDidMount() {
    this.timerID = window.setInterval(() => {
      this.setState((prevState) => ({
        // Nếu count đạt 10 thì reset về 0, ngược lại tăng lên 1
        count: prevState.count === 10 ? 0 : prevState.count + 1
      }));
    }, 1000);
  }

  // Được gọi ngay trước khi component bị gỡ bỏ
  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID); // Dừng interval
    }
  }

  render() {
    return (
      <div style={{ textAlign: "center", fontFamily: "sans-serif", fontSize: "24px", color: "#333" }}>
        <h2>Bộ đếm số</h2>
        <p>Giá trị hiện tại: {this.state.count}</p>
      </div>
    );
  }
}
