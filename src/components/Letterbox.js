import React from "react";
import { profile } from "../data/profile";
import "./Letterbox.css";

/** The postbox itself. Sized in em, so font-size scales the whole thing. */
export function Postbox({ className = "" }) {
  return (
    <div className={`postbox ${className}`} aria-hidden="true">
      <span className="postbox__flag" />
      <span className="postbox__body">
        <span className="postbox__slot" />
        <span className="postbox__plate">{profile.shortName}</span>
      </span>
    </div>
  );
}

/**
 * Plays over the contact form: the letter folds into an envelope and waits above the
 * slot while the message is sending; once it is really sent it drops in and the flag goes up.
 */
export function PostingScene({ posted }) {
  return (
    <div className={`posting ${posted ? "is-posted" : ""}`} aria-hidden="true">
      <Postbox className={posted ? "is-flagged" : ""} />
      <div className="posting__chute">
        <div className="envelope">
          <span className="envelope__back" />
          <span className="envelope__letter" />
          <span className="envelope__front" />
          <span className="envelope__flap" />
          <span className="envelope__seal">{profile.shortName[0]}</span>
        </div>
      </div>
    </div>
  );
}
