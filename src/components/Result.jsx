import React from "react";

const Result = ({ score, totalQuestionNum }) => {
  return (
    <>
      <h2>Kết Quả</h2>
      <p className="result">
        Bạn trả lời đúng {`${score} / ${totalQuestionNum}`} câu 👏👏👏
      </p>
      <button className="restart-button">Làm Lại Quiz</button>
    </>
  );
};

export default Result;
