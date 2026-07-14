import "./App.css";

function App() {
  const toggleTheme = () => { //Cria função chamada toggleTheme que vai ser executado ao clicar no botão
    const current = document.documentElement.getAttribute("data-theme"); //Vai ao elemento mais alto (tag html) e vê se tem o data-theme e copia o valor do mesmo, e se tiver, guarda no current

    document.documentElement.setAttribute( 
      "data-theme",
      current === "light" ? "dark" : "light",
    ); //agora vai a tag html e com o que está guardado, altera o valor da data-theme com a condição seguinte: se o current é light? então passa a dark, senão, fica light, ou seja, de <html> passa para <html data-theme="dark"> .
  };
  return <><button id="theme-toggle" onClick={toggleTheme}>
        Alternar Modo
      </button></>;
}

export default App;
