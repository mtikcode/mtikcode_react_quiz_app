import React from "react";

const Result = ({ score, totalQuestionNum, restartQuiz, reWatch }) => {
  return (
    <>
      <h2>Kết Quả</h2>
      <p className="result">
        Bạn trả lời đúng {score} / {totalQuestionNum} câu 👏👏👏
      </p>

      <div className="resultButtonsContainer">
        <button
          className="result-button"
          onClick={reWatch}
        >
          Xem Lại
        </button>
        <button
          className="result-button"
          onClick={restartQuiz}
        >
          Làm Lại Quiz
        </button>
      </div>
    </>
  );
};

export default Result;
