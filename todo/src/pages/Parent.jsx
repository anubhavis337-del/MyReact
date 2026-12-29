import { useState } from "react";
import Title from "./Title";
import Button from "./Button";
import Count from "./Count";
const Parent = () => {
  const [age, setAge] = useState(20);
  const [salary, setSalary] = useState(25000);

  function increment() {
    setAge(age + 1);
  }

  function incrementSalary() {
    setSalary(salary + 1);
  }
  return (
    <div>
     <Title/>
      <div>
        <Count text={age} />
        <Button onclick={increment}>incrementAge</Button>
      </div>
      <div>
        <Count text={salary} />
        <Button onclick={incrementSalary}>incrementSalary</Button>
      </div>
    </div>
  );
};
export default Parent;
