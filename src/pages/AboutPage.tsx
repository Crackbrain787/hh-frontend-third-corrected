import { Paper, Text } from '@mantine/core';

const AboutPage = () => {
  return (
    <Paper
      style={{
        maxWidth: '658px',
        margin: '80px auto',
        borderRadius: '12px',
        padding: '24px',              
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px', 
        backgroundColor: 'white',                   
      }}
    >
      <div
        style={{
          fontFamily: '"Open Sans", sans-serif',
          fontWeight: 700,
          fontSize: '26px',
          lineHeight: '135%',
        }}
      >
        Алексей Леонов
      </div>

      <Text
        style={{
          fontFamily: '"Open Sans", sans-serif',
          fontSize: '16px',
          lineHeight: 1.6,
        }}
      >
        Middle Frontend Developer (React, Redux), с опытом работы в создании и поддержке веб-приложений. Использую современные frontend - технологии. 
        Разрабатывал новый функционал, оптимизировал существующий код и улучшал пользовательский интерфейс.
      </Text>
    </Paper>
  );
};

export default AboutPage;