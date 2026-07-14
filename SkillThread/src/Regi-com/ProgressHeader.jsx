import "./ProgressHeader.css";

export default function ProgressHeader({ step = 1, title }) {
  const totalSteps = 4;

  return (
    <div className="progress-header">
      <div className="progress-steps">
        {[...Array(totalSteps)].map((_, index) => {
          const number = index + 1;

          return (
            <div className="step-wrapper" key={number}>
              <div
                className={`step-circle ${
                  step === number
                    ? "active"
                    : step > number
                    ? "completed"
                    : ""
                }`}
              >
                {number}
              </div>

              {number !== totalSteps && (
                <div
                  className={`step-line ${
                    step > number ? "completed" : ""
                  }`}
                ></div>
              )}
            </div>
          );
        })}
      </div>

      <h4 className="progress-title">{title}</h4>
    </div>
  );
}