import React from "react";
import {
  FiShoppingCart, FiBookOpen, FiUsers, FiBriefcase, FiFileText, FiSmartphone, FiDatabase, FiLock, FiGrid,
} from "react-icons/fi";

const Tile = ({ icon: Icon, children }) => (
  <span className="scene__tile">
    <Icon /> {children}
  </span>
);

const SCENES = {
  "web-apps": (
    <div className="scene scene--web">
      <div className="scene__window">
        <div className="scene__bar"><i /><i /><i /></div>
        <b /><b />
        <div className="scene__cols"><em /><em /><em /></div>
      </div>
      <div className="scene__phone"><b /><em /><em /></div>
    </div>
  ),
  "business-software": (
    <div className="scene scene--business">
      <Tile icon={FiShoppingCart}>E-commerce</Tile>
      <Tile icon={FiBookOpen}>LMS</Tile>
      <Tile icon={FiUsers}>CRM</Tile>
      <Tile icon={FiBriefcase}>HRMS</Tile>
    </div>
  ),
  automation: (
    <div className="scene scene--flow">
      <Tile icon={FiFileText}>Form sent</Tile>
      <span className="scene__wire"><i /></span>
      <Tile icon={FiSmartphone}>OTP checked</Tile>
      <span className="scene__wire"><i /></span>
      <Tile icon={FiDatabase}>Data saved</Tile>
    </div>
  ),
  "login-security": (
    <div className="scene scene--login">
      <span className="scene__lock"><FiLock /></span>
      <strong>One login</strong>
      <div className="scene__cols">
        <Tile icon={FiGrid}>App 1</Tile>
        <Tile icon={FiGrid}>App 2</Tile>
        <Tile icon={FiGrid}>App 3</Tile>
      </div>
    </div>
  ),
};

/** The picture hanging on the wall of each room. */
export default function RoomScene({ slug }) {
  return (
    <div className="room__picture" aria-hidden="true">
      {SCENES[slug]}
    </div>
  );
}
