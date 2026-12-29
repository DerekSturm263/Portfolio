'use client';

import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { PostCard } from './post-card';

type NewsPost = {
  title: string;
  description: string;
  series: string | null;
  url: string;
  publishedAt: string;
  publishedDate: string | null;
};

type SortOrder = 'ascending' | 'descending';

const ALL_SERIES = 'all-series';
const NO_SERIES = 'no-series';

export function NewsFeed({ posts }: { posts: NewsPost[] }) {
  const [ sortOrder, setSortOrder ] = useState<SortOrder>('descending');
  const [ seriesFilter, setSeriesFilter ] = useState(ALL_SERIES);

  const seriesOptions = Array.from(
    new Set(posts.flatMap((post) => post.series ? [ post.series ] : []))
  ).sort((first, second) => first.localeCompare(second));
  const hasPostsWithoutSeries = posts.some((post) => !post.series);

  const filteredPosts = posts.filter((post) => {
    if (seriesFilter === ALL_SERIES) {
      return true;
    }

    if (seriesFilter === NO_SERIES) {
      return !post.series;
    }

    return post.series === seriesFilter.slice('series:'.length);
  });

  const sortedPosts = [ ...filteredPosts ].sort((first, second) => {
    const firstDate = Date.parse(first.publishedAt);
    const secondDate = Date.parse(second.publishedAt);
    const firstTimestamp = Number.isNaN(firstDate) ? 0 : firstDate;
    const secondTimestamp = Number.isNaN(secondDate) ? 0 : secondDate;

    return sortOrder === 'ascending'
      ? firstTimestamp - secondTimestamp
      : secondTimestamp - firstTimestamp;
  });

  if (posts.length === 0) {
    return (
      <Typography variant='body1'>
        There are no news posts yet. Stay tuned!
      </Typography>
    );
  }

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <FormControl size='small' sx={{ minWidth: 220 }}>
          <InputLabel id='news-sort-label'>Sort by date</InputLabel>
          <Select<SortOrder>
            labelId='news-sort-label'
            value={sortOrder}
            label='Sort by date'
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <MenuItem value='ascending'>Date Ascending (oldest first)</MenuItem>
            <MenuItem value='descending'>Date Descending (newest first)</MenuItem>
          </Select>
        </FormControl>

        <FormControl size='small' sx={{ minWidth: 220 }}>
          <InputLabel id='news-series-label'>Filter by series</InputLabel>
          <Select<string>
            labelId='news-series-label'
            value={seriesFilter}
            label='Filter by series'
            onChange={(event) => setSeriesFilter(event.target.value)}
          >
            <MenuItem value={ALL_SERIES}>All series</MenuItem>
            {seriesOptions.map((series) => (
              <MenuItem key={series} value={`series:${series}`}>
                {series}
              </MenuItem>
            ))}
            {hasPostsWithoutSeries && (
              <MenuItem value={NO_SERIES}>No series</MenuItem>
            )}
          </Select>
        </FormControl>
      </Stack>

      {sortedPosts.length > 0 ? sortedPosts.map((post) => (
        <PostCard
          key={post.url}
          title={post.title}
          description={post.description}
          series={post.series}
          url={post.url}
          publishedDate={post.publishedDate}
        />
      )) : (
        <Typography variant='body1'>
          No posts match this series.
        </Typography>
      )}
    </Stack>
  );
}
