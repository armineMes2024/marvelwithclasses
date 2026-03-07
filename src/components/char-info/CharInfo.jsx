import { Component, Fragment } from 'react'
import Service from "../../services/service";
import Loader from "../loader/Loader";
import Error from "../error/Error";
import Skeleton from "../skeleton/Skeleton";

import "./charInfo.scss";


export default class CharInfo extends Component {
  state = {
    char: null,
    isLoading: false,
    isError: false
  };
  
  service = new Service()

  componentDidMount() {
    this.updateChar();
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.props.charId !== prevProps.charId) {
      this.updateChar();
    }
  }

  updateChar = () => {
    const { charId } = this.props;
    if (!charId) {
      return;
    }

    this.setState({ isLoading: true, isError: false });
    this.service.getCharacter(charId)
      .then(this.onCharLoaded)
      .catch(this.onError);
    
    // this.ankap.hello = 0; // For custom error
  }

  onCharLoaded = (char) => {
    this.setState({ char, isLoading: false, isError: false });
  }

  onError = (e) => {
    console.log(e);
    this.setState({ isLoading: false, isError: true });
  }

  render() {
    const { char, isLoading, isError } = this.state;
    return (
      <div className="char__info">
        {char || isLoading || isError ? null : < Skeleton /> }
        {isError ? <Error/> : null}
        {isLoading ? <Loader /> : null}
        {!(isLoading || isError || !char) ? <View char={char} /> : null}
      </div>
    );
  }
}

const View = ({ char }) => {
  const { name, description, thumbnail, homepage, wiki, comics } = char;
  return (
    <Fragment>
      <div className="char__basics">
        <img src={thumbnail} alt={name} />
        <div>
          <div className="char__info-name">{name}</div>
          <div className="char__btns">
            <a
              href={homepage}
              className="btn btn__main"
              rel="noreferrer"
              target="_blank"
            >
              <div className="inner">homepage</div>
            </a>
            <a
              href={wiki}
              className="btn btn__main"
              rel="noreferrer"
              target="_blank"
            >
              <div className="inner">Wiki</div>
            </a>
          </div>
        </div>
      </div>
      <div className="char__descr">
        { description }
      </div>
      <div className="char__comics">Comics:</div>
      <ul className="char__comics-list">
        {
          comics.map((comic,i) => {
            return (
              <li className="char__comics-item" key={i} >
                {comic}
              </li>
            );
          })
        }
      </ul>
     
    </Fragment>
  );
}