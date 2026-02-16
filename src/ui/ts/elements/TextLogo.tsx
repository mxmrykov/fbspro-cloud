// @ts-ignore
export default function TextLogo({ style=null, className=null}): React.JSX.Element {
  return <article className={`logo-block ${className}`} style={style != null ? style : {}}>
    <p>dev. by</p>
    <h3><span style={{color: "#7f0099"}}>o</span>veriss <span style={{color: "#7f0099"}}>c</span>loud <span style={{color: "#7f0099"}}>s</span>ervices</h3>
  </article>
}
