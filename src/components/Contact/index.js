import React from 'react'
import styled from 'styled-components'
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Alert } from '@mui/material';

const Container = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
position: relative;
z-index: 1;
align-items: center;
@media (max-width: 960px) {
    padding: 0px;
}
`

const Wrapper = styled.div`
position: relative;
display: flex;
justify-content: space-between;
align-items: center;
flex-direction: column;
width: 100%;
max-width: 1350px;
padding: 0px 0px 80px 0px;
gap: 12px;
@media (max-width: 960px) {
    flex-direction: column;
}
`

const Title = styled.div`
font-size: 42px;
text-align: center;
font-weight: 700;
margin-top: 20px;
  background: ${({ theme }) => theme.gradient_primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  @media (max-width: 768px) {
      margin-top: 12px;
      font-size: 32px;
  }
`;

const Desc = styled.div`
    font-size: 18px;
    text-align: center;
    max-width: 600px;
    color: ${({ theme }) => theme.text_secondary};
    @media (max-width: 768px) {
        margin-top: 12px;
        font-size: 16px;
    }
`;


const ContactForm = styled.form`
  width: 95%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.glass_bg};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid ${({ theme }) => theme.glass_border};
  padding: 32px;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  margin-top: 28px;
  gap: 16px;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(108, 99, 255, 0.2);
    box-shadow: 0 12px 40px rgba(108, 99, 255, 0.1);
  }
`

const ContactTitle = styled.div`
  font-size: 24px;
  margin-bottom: 6px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`

const ContactInput = styled.input`
  flex: 1;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid ${({ theme }) => theme.glass_border};
  outline: none;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 14px 16px;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
  }
  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
    opacity: 0.6;
  }
`

const ContactInputMessage = styled.textarea`
  flex: 1;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid ${({ theme }) => theme.glass_border};
  outline: none;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 14px 16px;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  resize: vertical;
  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
  }
  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
    opacity: 0.6;
  }
`

const ContactButton = styled.input`
  width: 100%;
  text-decoration: none;
  text-align: center;
  background: linear-gradient(135deg, #6c63ff 0%, #00d4aa 100%);
  background-size: 200% 200%;
  animation: gradientShift 3s ease infinite;
  padding: 14px 16px;
  margin-top: 4px;
  border-radius: 12px;
  border: none;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.5px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(108, 99, 255, 0.3);
  }
`



const Contact = () => {
  const [open, setOpen] = React.useState('hidden');
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_t24daip', 'template_vso1rkb', form.current, 'elqKDzU9D5iWKzLEk')
      .then((result) => {
        setOpen('visible');
        form.current.reset();
      }, (error) => {
        console.log(error.text);
      });
  }

  return (
    <Container>
      <Wrapper>
        <Title>Contact</Title>
        <Desc>Feel free to reach out to me for any questions or opportunities!</Desc>
        <ContactForm ref={form} onSubmit={handleSubmit}>
          <ContactTitle>Email Me 🚀</ContactTitle>
          <ContactInput required type="email" placeholder="Your Email" name="user_email" />
          <ContactInput required placeholder="Your Name" name="user_name" />
          <ContactInput required placeholder="Subject" name="user_subject" />
          <ContactInputMessage required placeholder="Message" rows="4" name="message" />
          <ContactButton type="submit" value="Send" />
        </ContactForm>
        <Alert
          variant="filled"
          severity="success"
          closeText='x'
          onClose={() => setOpen('hidden')}
          sx={{
            visibility: open,
            zIndex: 15555555,
            display: 'flex',
            position: 'fixed',
            bottom: 24,
            left: 24,
            right: 'auto',
            borderRadius: '12px'
          }}>Mail sent successfully!</Alert>
      </Wrapper>
    </Container>
  )
}

export default Contact