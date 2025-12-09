import { Form, FormGroup, Label, Input, Button } from 'reactstrap';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';
const data = {
  email: '',
  password: '',
};
export default function Login() {
  const [formData, setFormData] = useState(data);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((oldState) => ({ ...oldState, [name]: value }));
  }
  const history = useHistory();

  function handleSubmit(event) {
    event.preventDefault();
    axios
      .get('https://6540a96145bedb25bfc247b4.mockapi.io/api/login')
      .then((response) => {
        const user = response.data.find(
          (u) => u.email === formData.email && u.password === formData.password
        );
        if (user) {
          history.push('/main');
        } else {
          history.push('/error');
        }
      })
      .catch((error) => {
        console.log(error);
        history.push('/error');
      });
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label for="exampleEmail">Email</Label>
        <Input
          id="exampleEmail"
          name="email"
          placeholder="Enter your email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <Label for="examplePassword">Password</Label>
        <Input
          id="examplePassword"
          name="password"
          placeholder="Enter your password "
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
      </FormGroup>
      <Button color="primary">Sign In</Button>
    </Form>
  );
}
