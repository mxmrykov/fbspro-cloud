// @ts-ignore
export default function MiniTextLogo({ style=null, className=null}): React.JSX.Element {
  return <article className={`logo-block logo-block-mini ${className}`} style={style != null ? style : {}}>
    <p>dev. by</p>
    <h3><span style={{color: "#7f0099"}}>o</span>veriss <span style={{color: "#7f0099"}}>c</span>loud <span style={{color: "#7f0099"}}>s</span>ervices</h3>
  </article>
}
