import './Header.css';

function Header(props){
    return(
    <div className="head">
        <h1 style={{margin:0}}>{props.header}</h1>
        {props.children}
    </div>
    )
}
export default Header;