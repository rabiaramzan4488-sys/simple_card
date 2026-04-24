import './Card.css';
import profile from '../assets/profile.jpg'; // put your image in src/assets

const Card = () => {
  return (
    <div className="card">
      <img src={profile} alt="Profile" className="profile-img" />
      <h2 className="title">
        Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport 126666
      </h2>
      <div className="rating">
        <span className="stars">★★★★☆</span>
        <span className="rating-value">4.0</span>
      </div>
      <div className="price">$499</div>
      <button className="add-button">Add to cart</button>
    </div>
  );
};

export default Card;
