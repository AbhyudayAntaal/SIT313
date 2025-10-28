import Card from "./Card";
import { faker } from "@faker-js/faker";
import './Cardlist.css';

function CardList(props) {
  return (
    <div className="card-list">
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
      <Card
        image={faker.image.avatar()}
        name={faker.person.fullName()}
        position={faker.person.jobTitle()}
      />
    </div>
  );
}

export default CardList;
