import React, { Component } from "react";

type State = {
  time: Date;
};

export default class Clock extends Component<{}, State> {
  timerID: number | undefined;

  constructor(props: {}) {
    super(props);
    this.state = {
      time: new Date()
    };
  }

  componentDidMount() {
    this.timerID = window.setInterval(() => { // vòng lặp
      this.setState({ time: new Date() }); // Cập nhật thời gian mỗi giây
    }, 1000);
  }

  componentWillUnmount() {
    // Xóa interval khi component bị unmount
    if (this.timerID) {
      clearInterval(this.timerID); // dừng interval
    }
  }

  render() {
    return (
      <div style={{ textAlign: "center",fontFamily: "sans-serif", color: "#818b86", fontSize: "20px" }}>
        <p>Thời gian hiện tại:   {this.state.time.toLocaleTimeString([], { hour12: false })}</p> {/* Bỏ AM*/}
      </div>
    );
  }
}
