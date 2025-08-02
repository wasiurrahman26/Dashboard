import React from "react";
import { useState, useContext } from "react";
import { Tooltip, Grow, Button } from "@mui/material";
import GeneralContext from "./GeneralContext";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";
import { watchlist } from "../data/Data";
const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchlistItem stock={stock} key={index} />;
        })}
      </ul>
    </div>
  );
};

export default WatchList;

const WatchlistItem = ({ stock }) => {
  const [showWatchlist, setshowWatchlist] = useState(false);

  const hanldeMouseEnter = (e) => {
    setshowWatchlist(true);
  };
  const hanldeMouseLeaver = (e) => {
    setshowWatchlist(false);
  };

  return (
    <li onMouseEnter={hanldeMouseEnter} onMouseLeave={hanldeMouseLeaver}>
      <div className="item">
        <p className={stock.isDown ? "dowm" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlist && <WatchListAction uid={stock.name} />}
    </li>
  );
};

const WatchListAction = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          slots={{ transition: Grow }}
          onClick={handleBuyClick}
        >
          <Button className="buy">Buy</Button>
        </Tooltip>
      </span>
      <span>
        <Tooltip
          title="sell (s)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <Button className="sell">sell</Button>
        </Tooltip>
      </span>
      <span>
        <Tooltip
          title="sell (s)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <Button className="actions">
            <BarChartOutlined className="icon" />
          </Button>
        </Tooltip>
      </span>
      <span>
        <Tooltip
          title="sell (s)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <Button className="actions">
            <MoreHoriz className="icon" />
          </Button>
        </Tooltip>
      </span>
    </span>
  );
};
