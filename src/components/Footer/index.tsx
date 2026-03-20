import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';

const Footer: React.FC = () => {
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright="Powered by Ant Design & Customized by allegria"
      links={[
        {
          key: 'github',
          title: <GithubOutlined />,
          href: 'https://github.com/yxjdhhn/react-ant-template',
          blankTarget: true,
        },
        {
          key: 'Ant Design Pro',
          title: 'Ant Design Pro',
          href: 'https://pro.ant.design',
          blankTarget: true,
        },
        {
          key: 'Ant Design',
          title: 'Ant Design',
          href: 'https://ant.design',
          blankTarget: true,
        },
        {
          key: 'Pro Components',
          title: 'Pro Components',
          href: 'https://procomponents.ant.design',
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
