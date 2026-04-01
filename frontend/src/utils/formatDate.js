import moment from 'moment';

export const formatRelativeTime = (date) => {
  return moment(date).fromNow();
};
