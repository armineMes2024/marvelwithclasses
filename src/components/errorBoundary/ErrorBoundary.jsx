import { Component } from "react";
import Error from "../error/Error";

export class ErrorBoundary extends Component {
  state = {
    error: false
  }

  // static getDerivedStateFromError(error) {
  //   console.log(error);
  //   return {error: true}
  // }

  componentDidCatch(error, errorInfo) {
    console.log("CDC", error, errorInfo);
    this.setState({ error: true });
  }

  render() {
    if (this.state.error) {
      return <Error />;
    }
    return this.props.children;
  }
}