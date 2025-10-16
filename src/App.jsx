import { useState } from "react";

function App() {
  const [inputStudy, setInputStudy] = useState("");
  const [inputTime, setInputTime] = useState("");
  const [list, setList] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const showContent = () => {
    if (inputStudy === "" || inputTime === "") {
      setErrorMsg("入力されていない項目があります");
      return;
    }
    setList([...list, { study: inputStudy, time: inputTime }]);
    setInputStudy("");
    setInputTime("");
    setErrorMsg("");
  };

  const totalTime = list.reduce((sum, item) => sum + Number(item.time), 0);

  return (
    <>
      <div className="wrapper">
        <div className="content-wrapper">
          <div className="form_section">
            <div className="content">
              <p>学習内容</p>
              <input
                type="text"
                value={inputStudy}
                onChange={(e) => setInputStudy(e.target.value)}
              />
            </div>
            <div className="time">
              <p>学習時間</p>
              <input
                type="number"
                value={inputTime}
                onChange={(e) => setInputTime(e.target.value)}
              />
            </div>
          </div>
          <div className="output_section">
            <p>時間</p>
            <label id="outputLearning">
              入力されている学習内容：{inputStudy}
            </label>
            <br />
            <label id="outputStudy">入力されている勉強内容：{inputTime}</label>
            <div className="list">
              {list.map((item, idx) => (
                <div key={idx}>
                  {item.study}
                  {item.time}時間
                </div>
              ))}
            </div>
          </div>
          <button onClick={showContent}>登録</button>
          <div id="errorMsg">{errorMsg}</div>
          <p id="total">合計時間：{totalTime}/1000(h)</p>
        </div>
      </div>
    </>
  );
}

export default App;
