
function Data({id, picturename, img, description}){
    const link = "http://127.0.0.1:8000/storage/";
    const imgs = link + img
    return <div className="boxes">
        <div>
        <img src={imgs} /><br/>
        </div>
        <div className="text">
        <h3>{picturename}</h3>
        {description}
        </div>
        </div>
}
export default Data;