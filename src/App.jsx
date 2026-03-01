// Componentes do React-Icons

import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { FiSend } from "react-icons/fi";

// import Components React

import UseForm from "../src/components/UserForm";
import ReviewForm from "../src/components/ReviewForm";
import Thanks from "../src/components/Thanks";
import Steps from "./components/Steps";

// import Hooks

import { useForm } from "./hooks/useForm";
import { useState } from "react";

// import CSS
import "./App.css";

const saveLocalStorage = (data) => {
  localStorage.setItem("formData", JSON.stringify(data));
};

const getLocalStorage = () => {
  const data = localStorage.getItem("formData");
  return data ? JSON.parse(data) : null;
};

function App() {
  const formTemplate = {
    name: "",
    email: "",
    review: "",
    comment: "",
  };

  const [data, setData] = useState(formTemplate ? getLocalStorage() : formTemplate);

  const updateFieldHandler = (key, value) => {
    
    setData((prev) => {
      const newData = { ...prev, [key]: value };
      saveLocalStorage(newData);
      return newData;
    });
  }

  const formComponents = [
    <UseForm data={data} updateFieldHandler={updateFieldHandler} />,
    <ReviewForm data={data} updateFieldHandler={updateFieldHandler} />,
    <Thanks data={data} />,
  ];

  const { currentStep, currentComponent, changeStep, isFirstStep, isLastStep } =
    useForm(formComponents);

  return (
    <>
      <div className="app">
        <div className="header">
          <h1>Deixe sua avaliação</h1>
          <p>
            Ficamos felizes com a sua compra, utilize o formulário abaixo para
            avaliar o produto adquirido.
          </p>
        </div>
        <div className="form-container">
          <Steps currentStep={currentStep} />
          <form onSubmit={(e) => changeStep(currentStep + 1, e)}>
            <div className="inputs-container">{currentComponent}</div>
            <div className="actions">
              {!isFirstStep && (
                <button
                  type="button"
                  onClick={() => changeStep(currentStep - 1)}
                >
                  <GrFormPrevious />
                  <span>Voltar</span>
                </button>
              )}
              {!isLastStep ? (
                <button type="submit">
                  <span>Avançar</span>
                  <GrFormNext />
                </button>
              ) : (
                <button type="button">
                  <span>Enviar</span>
                  <FiSend />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
