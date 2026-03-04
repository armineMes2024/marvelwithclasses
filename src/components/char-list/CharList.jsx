// import { Component } from 'react'
// import Service from "../../services/service";
// import Loader from "../loader/Loader";
// import Error from "../error/Error";

// import "./charList.scss";

// export default class CharList extends Component {
//   state = {
//     charList: [],
//     isLoading: true,
//     isRequestLoading: false,
//     isError: false,
//     isNoMoreChars: false,
//     offset: 0
//   }

//   service = new Service()

//   componentDidMount() {
//     this.onRequest()
//   }

//   componentDidUpdate(_, prevState) {
//     if (prevState.offset !== this.state.offset) {
//       this.setState({
//         isNoMoreChars: this.state.offset > this.state.charList.length
//       });
//     }
//   }
//   onRequest = (offset = 0) => {
//     this.onCharListLoading();
//     this.service.getAllCharacters(offset)
//       .then(this.onCharListLoaded)
//       .catch(this.onError);
//   }

//   onCharListLoading = () => {
//     this.setState({ isRequestLoading: true });
//   }

//   onCharListLoaded = (newCharList) => {
//     this.setState(({ offset, charList }) => ({
//       charList: [...charList, ...newCharList],
//       isRequestLoading: false,
//       isLoading: false,
//       isError: false,
//       offset: offset + 6,
//       isNoMoreChars: this.state.offset > this.state.charList.length
//     }));
//   }

//   onError = (e) => {
//     this.setState({ isError: true, isLoading: false });
//   }

//   renderItems(arr) {
//     const items = arr.map((item) => {
//       return (
//         <li
//           onClick={() => this.props.onCharSelected(item.id)}
//           className="char__item"
//           key={item.id}
//         >
//           <img src={item.thumbnail ? item.thumbnail : "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/no-profile-picture-icon.png"} alt={item.name} />
//           <div className="char__name">{item.name}</div>
//         </li>
//       );
//     });
//     return (
//       <ul className="char__grid">
//         {items}
//       </ul>
//     );
//   }

//   render() {
//     const { charList, isLoading, isError, isRequestLoading, isNoMoreChars } = this.state;

//     const items = this.renderItems(charList);

//     return (
//       <div className="char__list">
//         {isError ? <Error /> : null}
//         {isLoading || isRequestLoading ? <Loader /> : null}
//         {!(isLoading || isRequestLoading || isError) ? items : null}

//         {
//           isNoMoreChars ? null : <button
//             onClick={() => this.onRequest(this.state.offset)}
//             className="btn btn__main btn__long"
//             disabled={this.state.isRequestLoading}
//           >
//             <div className="inner">
//               {this.state.isRequestLoading ? "Loading" : "Load More"}
//             </div>
//           </button>
//         }
 
//       </div>
//     );
//   }
// }

// // char__item_selected
import { Component } from 'react'
import Service from "../../services/service";
import Loader from "../loader/Loader";
import Error from "../error/Error";

import "./charList.scss";

export default class CharList extends Component {

  state = {
    charList: [],
    isLoading: true,
    isRequestLoading: false,
    isError: false,
    isNoMoreChars: false,
    offset: 0
  }

  service = new Service()

  componentDidMount() {
    this.onRequest();
    window.addEventListener("scroll", this.onScroll);
  }

  componentWillUnmount() {

    window.removeEventListener("scroll", this.onScroll);
  }


  onScroll = () => {
    const { isRequestLoading, isNoMoreChars, offset } = this.state;

    if (isRequestLoading || isNoMoreChars) return;

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 100
    ) {
      this.onRequest(offset);
    }
  };

  onRequest = (offset = 0) => {
    this.onCharListLoading();
    this.service.getAllCharacters(offset)
      .then(this.onCharListLoaded)
      .catch(this.onError);
  }

  onCharListLoading = () => {
    this.setState({ isRequestLoading: true });
  }

  onCharListLoaded = (newCharList) => {
    this.setState(({ offset, charList }) => ({
      charList: [...charList, ...newCharList],
      isRequestLoading: false,
      isLoading: false,
      isError: false,
      offset: offset + 6,
      isNoMoreChars: newCharList.length < 6 
    }));
  }

  onError = () => {
    this.setState({
      isError: true,
      isLoading: false,
      isRequestLoading: false
    });
  }

  renderItems(arr) {
    const items = arr.map((item) => {
      return (
        <li
          onClick={() => this.props.onCharSelected(item.id)}
          className="char__item"
          key={item.id}
        >
          <img
            src={
              item.thumbnail
                ? item.thumbnail
                : "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/no-profile-picture-icon.png"
            }
            alt={item.name}
          />
          <div className="char__name">{item.name}</div>
        </li>
      );
    });

    return <ul className="char__grid">{items}</ul>;
  }

  render() {
    const { charList, isLoading, isError, isRequestLoading } = this.state;

    const items = this.renderItems(charList);

    return (
      <div className="char__list">

        {isError && <Error />}

        {isLoading && <Loader />}

        {!isLoading && !isError && items}

       
        {isRequestLoading && !isLoading && <Loader />}

      </div>
    );
  }
}