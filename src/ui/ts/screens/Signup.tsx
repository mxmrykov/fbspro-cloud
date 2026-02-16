import TextLogo from "../elements/TextLogo.tsx";

export default function Signup(): React.JSX.Element {
  return <section className="screen-center with-bg">
    <article className="auth-window animate__animated animate__fadeInUp">
      <div style={{textAlign: "center"}}>
        <h1 style={{ fontSize: "3.0rem" }}>FbsPro</h1>
        <h2>Sign up</h2>
      </div>
      <div className="column" style={{marginBlock: 40, gap: 15}}>
        <input type="text" placeholder="Your name" />
        <input type="text" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Sign up</button>
      </div>
      <div className="column" style={{marginBottom: 5}}>
        <a href="/auth">Sign in</a>
      </div>
    </article>
    {/*@ts-ignore*/}
    <TextLogo style={{position: "fixed", top: 15, left: 15, opacity: "0.4"}} />
  </section>
}
