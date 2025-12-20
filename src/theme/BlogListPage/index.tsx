import React from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import type {Props} from '@theme/BlogListPage';
import BlogPostItems from '@theme/BlogPostItems';
import styles from './styles.module.css';

function BlogListPageMetadata(props: Props): React.JSX.Element {
  const {metadata} = props;
  return (
    <>
      <PageMetadata title={metadata.blogTitle} description={metadata.blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function BlogListPageContent(props: Props): React.JSX.Element {
  const {metadata, items} = props;
  return (
    <BlogLayout>
      <div className={styles.blogListContainer}>
        {/* Hero Section */}
        <div className={styles.blogHero}>
          <div className="container">
            <h1 className={styles.blogTitle}>Latest Insights</h1>
            <p className={styles.blogSubtitle}>
              Explore cutting-edge articles on Physical AI, Robotics, and Humanoid Systems
            </p>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="container">
          <div className={styles.blogGrid}>
            <BlogPostItems items={items} />
          </div>
          <BlogListPaginator metadata={metadata} />
        </div>
      </div>
    </BlogLayout>
  );
}

export default function BlogListPage(props: Props): React.JSX.Element {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <BlogListPageMetadata {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
