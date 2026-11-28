// A staff grant's request id, sent with every Confirm of it: the api answers an id it has seen with that grant's result
// instead of granting again (and forgets an id whose grant failed, so it can be retried).

export interface GrantAttempt {
  userId: string,
  amount: number,
  requestId: string,
}

// The grant the confirm opens with. The last attempt's id again when it's for the same user and amount: it may have
// gone through without an answer reaching the page (a timeout), and closing that dialog and pressing Grant again used
// to make a new id, granting the credits twice. Anything else is a new grant with a new id. The page forgets the last
// attempt once one went through, so granting the same again on purpose still works
export function grantAttempt(last: GrantAttempt | null, userId: string, amount: number, newId: () => string): GrantAttempt {
  if (last && last.userId === userId && last.amount === amount) {
    return last;
  }
  return {userId, amount, requestId: newId()};
}
