import React from 'react';
import clsx from 'clsx';
import BlogPostItemContainer from '@theme/BlogPostItem/Container';
import BlogPostItemHeader from '@theme/BlogPostItem/Header';
import BlogPostItemContent from '@theme/BlogPostItem/Content';
import BlogPostItemFooter from '@theme/BlogPostItem/Footer';
import type {Props} from '@theme/BlogPostItem';
import styles from './styles.module.css';

export default function BlogPostItem({children, className}: Props): React.JSX.Element {
  const isBlogPostPage = typeof window !== 'undefined' && window.location.pathname.includes('/blog/') && !window.location.pathname.endsWith('/blog') && !window.location.pathname.endsWith('/blog/');
  
  return (
    <BlogPostItemContainer className={clsx(
      !isBlogPostPage && styles.blogPostCard,
      className
    )}>
      <BlogPostItemHeader />
      <BlogPostItemContent>{children}</BlogPostItemContent>
      {!isBlogPostPage && (
        <div className={styles.cardFooter}>
          <BlogPostItemFooter />
        </div>
      )}
      {isBlogPostPage && <BlogPostItemFooter />}
    </BlogPostItemContainer>
  );
}
