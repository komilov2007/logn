import React, { memo } from 'react';
import Login from '../assets/login.png';
import {
  Card,
  Row,
  Col,
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  Divider,
  Space,
} from 'antd';
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  GoogleOutlined,
  AppleOutlined,
  FacebookFilled,
} from '@ant-design/icons';
import { Link } from 'react-router-dom'; // <-- React Router Link

const { Title, Text } = Typography;

const LoginPage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
      <Card className="max-w-5xl w-full shadow-xl p-6 rounded-2xl">
        <Row gutter={[40, 20]}>
          {/* LEFT SIDE */}
          <Col xs={24} md={12}>
            <div className="mb-6">
              <Title level={2}>Login</Title>
              <Text>Login to access your travelwise account</Text>
            </div>

            <Form layout="vertical" className="mt-4">
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, message: 'Enter email' }]}
              >
                <Input
                  placeholder="rahmatulloh.komilov@gmail.com"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Enter password' }]}
              >
                <Input.Password
                  placeholder="••••••••••"
                  iconRender={(visible) =>
                    visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                  }
                  size="large"
                />
              </Form.Item>

              <div className="flex justify-between items-center mb-4">
                <Checkbox>Remember me</Checkbox>
                <Link to="/forgot-password" className="text-[#ff6b6b]">
                  Forgot Password
                </Link>
              </div>

              <Button
                type="primary"
                block
                size="large"
                style={{ background: '#4c6ef5' }}
              >
                Login
              </Button>

              <div className="text-center mt-3">
                Don't have an account?{' '}
                <Link to="/signup" className="text-[#ff6b6b]">
                  Sign up
                </Link>
              </div>

              <Divider>Or login with</Divider>

              <Space
                direction="vertical"
                size="middle"
                style={{ width: '100%' }}
              >
                <div className="flex gap-4">
                  <Button block size="large" icon={<FacebookFilled />}></Button>
                  <Button block size="large" icon={<GoogleOutlined />}></Button>
                  <Button block size="large" icon={<AppleOutlined />}></Button>
                </div>
              </Space>
            </Form>
          </Col>

          {/* RIGHT IMAGE */}
          <Col xs={24} md={12}>
            <div className="flex justify-center items-center h-full bg-white rounded-xl p-4">
              <img
                src={Login}
                alt="Placeholder"
                className="rounded-lg w-full object-cover"
              />
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default memo(LoginPage);
