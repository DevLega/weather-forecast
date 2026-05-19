import React, { useState } from "react";
import {
  ModalOverlay,
  ModalBox,
  Title,
  Label,
  Input,
  Button,
  FooterText
} from "../../styles/Modal/SignUpModal.styled";

export default function SignUpModal({ onClose }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>

        <Title>Sign up</Title>

        <Label>Username</Label>
        <Input name="username" placeholder="Username" onChange={handleChange} />

        <Label>E-Mail</Label>
        <Input name="email" placeholder="E-Mail" onChange={handleChange} />

        <Label>Password</Label>
        <Input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <Button>Sign up</Button>

        <FooterText>
          Already have an account? <span>Log In</span>
        </FooterText>

      </ModalBox>
    </ModalOverlay>
  );
}