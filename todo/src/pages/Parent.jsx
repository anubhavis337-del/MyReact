import React, { useCallback } from "react";
import { useState } from "react";
import Title from "./Title";
import Button from "./Button";
import Count from "./Count";
const Parent = () => {
  const [age, setAge] = useState(20);
  const [salary, setSalary] = useState(25000);

  const increment = useCallback(function () {
    setAge(age + 1);
  },
[age],
);

  const incrementSalary =useCallback(function(){
    setSalary(salary+1)
  },
[salary],
)
  
  return (
    <div>
      <Title />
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
export default React.memo(Parent);
