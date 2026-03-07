// CharSearch.js
import { Component } from "react";
import Service from "../../services/service";
import "./charSearch.scss";

export default class CharSearch extends Component {
  state = {
    name: "",
    error: false,
    found: false,
    notFound: false,
    char: null
  };

  service = new Service();

  onValueChange = (e) => {
    this.setState({
      name: e.target.value,
      error: false,
      found: false,
      notFound: false,
      char: null,
      modalOpen: false
    });
  };

  onSubmit = (e) => {
    e.preventDefault();
    const { name } = this.state;

    if (!name.trim()) {
      this.setState({ error: true });
      return;
    }

    this.service.getCharacterByName(name)
      .then((char) => {
        if (char) {
          this.setState({ found: true, notFound: false, char });
        } else {
          this.setState({ notFound: true, found: false, char: null });
        }
      })
      .catch(() => {
        this.setState({ notFound: true, found: false, char: null });
      });
  };

  render() {
    const { name, error, found, notFound, char } = this.state;

    return (
      <div className="char__search">
        <form onSubmit={this.onSubmit}>
          <label className="char__search-label">
            Or find a character by name:
          </label>

          <div className="char__search-wrapper">
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={this.onValueChange}
            />
            <button className="button button__main" type="submit">
              <div className="inner">FIND</div>
            </button>
          </div>

          {error && <div className="char__search-error">This field is required</div>}

          {found && char && (
            <div className="char__search-success">
              There is! Visit {char.name} page?
              <button
                className="button button__secondary"
                onClick={() => this.setState({ modalOpen: true })}
                type="button"
              >
                <div className="inner">TO PAGE</div>
              </button>
            </div>
          )}

          {notFound && <div className="char__search-error">The character was not found. Check the name and try again</div>}
        </form>
        {this.state.modalOpen && this.state.char && (
          <div className="char-modal">
            <div className="char-modal__content">

              <button
                className="char-modal__close"
                onClick={() => this.setState({ modalOpen: false })}
              >
                ✖
              </button>

              <img src={this.state.char.thumbnail} alt={this.state.char.name} />

              <h2>{this.state.char.name}</h2>

              <p>
                {this.state.char.description || "No description available"}
              </p>

            </div>
          </div>
        )}
      </div>
    );
  }
}