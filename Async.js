function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        const userData = {
          id: userId,
          name: `Username ${userId}`,
          email: `user${userId}@gmail.com`
        };
        resolve(userData);
      } else {
        reject(new Error("Invalid userId: userId must be a positive number."));
      }
    }, 1500);
  });
}
fetchUserData("Mc.")
  .then(user => {
    console.log("User data has been collected successfully:", user);
  })
  .catch(error => {
    console.error("there is an error", error.message);
  });
fetchUserData(5)
  .then(user => {
    console.log("User data collected successfully:", user);
  })
  .catch(error => {
    console.error("Error has been found:", error.message);
  });
fetchUserData(0)
  .then(user => {
    console.log("User data collected successfully:", user);
  })
  .catch(error => {
    console.error("Error found:", error.message);
  });
  function generateUserHTML(user) {
  return `
        <div class="user-card">
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>ID: ${user.id}</p>
            <p>signin: ${user.signin}</p>
        </div>
    `;
}
function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
      if (userId > 0) {
              resolve([
         {
            id: 1,
            title: "Football match",
            content: "Injuries are bound to happen",
            userId: userId
            },
                    {
              id: 2,
                title: "Fifa",
                content: "Real Madrid is wayy to powerful in fifa",
                userId: userId
                  }
                ]);
         } else {
                reject(" Error: userId is invalid. .");
            }
        }, 1000);
    });
}
function getUserWithPosts(userId) {
    return fetchUserData(userId)
        .then(user => {
            return fetchUserPosts(user.id).then(posts => {
                return {
                    user: user,
                    posts: posts
                };
            });
        })
        .catch(error => {
            console.error("There was a problem in your promise chain", error);
        });
}
async function getUserWithPosts(userId) {
    try {
        console.log("Step 1: Starting to fetch user data...");
        const user = await fetchUserData(userId);
        console.log("Step 1: User fetched:", user);
        console.log("Step 2: Starting to fetch user's posts...");
        const posts = await fetchUserPosts(user.id);
        console.log(`Step 2: post ${posts.length} fetched ${user.id}.`);
        console.log("Step 3: Combining user and posts...");
        const combined = { user, posts };
        console.log("Step 4: Done — returning combined data.");
        return combined;
    } catch (error) {
        console.error("there has been an error fetching user and posts:", error);
        return null;
    }
}
async function fetchMultipleUsers(userIds) {
    const promises = userIds.map(id =>
        fetchUserData(id).catch(error => {
            console.error(`Error fetching user ${id}:`, error);
            return null;
        })
    );
    const results = await Promise.all(promises);
    return results.filter(user => user !== null);
}
async function fetchUsersAndPosts(userIds) {
    try {
        const userPromises = userIds.map(id =>
            fetchUserData(id).catch(err => {
                console.error(`Error fetching user ${id}:`, err);
                return null;
            })
        );
        const users = await Promise.all(userPromises);
        const validUsers = users.filter(u => u !== null);
        const postsPromises = validUsers.map(user =>
            fetchUserPosts(user.id).catch(err => {
                console.error(`Error fetching posts ${user.id}:`, err);
                return [];
            })
        );
        const allPosts = await Promise.all(postsPromises);
        const combined = validUsers.map((user, index) => {
            return {
                user: user,
                posts: allPosts[index]
            };
        });
        return combined;
    } catch (error) {
        console.error("an error has occured", error);
        return [];
    }
}
async function testUserFetch() {
    console.log(" TEST: Single User Fetch ");
    try {
        const singleUser = await fetchUserData(2);
        console.log("Single user fetched successfully:", singleUser);
    } catch (error) {
        console.error("Error fetching single user:", error);
    }
    console.log("\n=== TEST: Multiple User Fetch ===");
    try {
        const multipleUsers = await fetchMultipleUsers([2, 3, 4]);
        console.log("Multiple users fetched successfully:", multipleUsers);
    } catch (error) {
        console.error("Error fetching multiple users:", error);
    }
    console.log("\n=== TEST: Error Handling ===");
    try {
        const badUser = await fetchUserData(5);
        console.log("This should NOT print:", badUser);
    } catch (error) {
        console.error("Expected error caught:", error.message);
    }
}
testUserFetch();function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        const userData = {
          id: userId,
          name: `Username ${userId}`,
          email: `user${userId}@gmail.com`
        };
        resolve(userData);
      } else {
        reject(new Error("Invalid userId: userId must be a positive number."));
      }
    }, 1500);
  });
}
fetchUserData("Mc.")
  .then(user => {
    console.log("User data fetched successfully:", user);
  })
  .catch(error => {
    console.error("there has been an error", error.message);
  });
fetchUserData(5)
  .then(user => {
    console.log("User data fetched successfully:", user);
  })
  .catch(error => {
    console.error("Error found:", error.message);
  });
fetchUserData(0)
  .then(user => {
    console.log("User data fetched successfully:", user);
  })
  .catch(error => {
    console.error("Error found:", error.message);
  });
  function generateUserHTML(user) {
  return `
        <div class="user-card">
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>ID: ${user.id}</p>
            <p>signin: ${user.signin}</p>
        </div>
    `;
}
function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
      if (userId > 0) {
              resolve([
         {
            id: 1,
            title: "Workout routine",
            content: "Staying fit is important",
            userId: userId
            },
                    {
              id: 2,
                title: "Study tips",
                content: "Consistency is key to learning",
                userId: userId
                  }
                ]);
         } else {
                reject(" Error: userId is invalid. .");
            }
        }, 1000);
    });
}
function getUserWithPosts(userId) {
    return fetchUserData(userId)
        .then(user => {
            return fetchUserPosts(user.id).then(posts => {
                return {
                    user: user,
                    posts: posts
                };
            });
        })
        .catch(error => {
            console.error("There", error);
        });
}
async function getUserWithPosts(userId) {
    try {
        console.log("Step 1: Starting to find user data...");
        const user = await fetchUserData(userId);
        console.log("Step 1: User collected:", user);
        console.log("Step 2: Starting to find user's posts...");
        const posts = await fetchUserPosts(user.id);
        console.log(`Step 2: post ${posts.length} found ${user.id}.`);
        console.log("Step 3: Combining user and posts...");
        const combined = { user, posts };
        console.log("Step 4: Done — returning combined data.");
        return combined;
    } catch (error) {
        console.error("there has been an error in collecting user and posts:", error);
        return null;
    }
}
async function fetchMultipleUsers(userIds) {
    const promises = userIds.map(id =>
        fetchUserData(id).catch(error => {
            console.error(`Error finding user ${id}:`, error);
            return null;
        })
    );
    const results = await Promise.all(promises);
    return results.filter(user => user !== null);
}
async function fetchUsersAndPosts(userIds) {
    try {
        const userPromises = userIds.map(id =>
            fetchUserData(id).catch(err => {
                console.error(`Error finding user ${id}:`, err);
                return null;
            })
        );
        const users = await Promise.all(userPromises);
        const validUsers = users.filter(u => u !== null);
        const postsPromises = validUsers.map(user =>
            fetchUserPosts(user.id).catch(err => {
                console.error(`Error in collecting posts ${user.id}:`, err);
                return [];
            })
        );
        const allPosts = await Promise.all(postsPromises);
        const combined = validUsers.map((user, index) => {
            return {
                user: user,
                posts: allPosts[index]
            };
        });
        return combined;
    } catch (error) {
        console.error("an error has occured", error);
        return [];
    }
}
async function testUserFetch() {
    console.log(" TEST: Single User Fetch ");
    try {
        const singleUser = await fetchUserData(2);
        console.log("Single user found successfully:", singleUser);
    } catch (error) {
        console.error("Error in finding single user:", error);
    }
    console.log("\n=== TEST: Multiple User Fetch ===");
    try {
        const multipleUsers = await fetchMultipleUsers([2, 3, 4]);
        console.log("Multiple users collected successfully:", multipleUsers);
    } catch (error) {
        console.error("Error collecting multiple users:", error);
    }
    console.log("\n=== TEST: Error Handling ===");
    try {
        const badUser = await fetchUserData(5);
        console.log("This should NOT print:", badUser);
    } catch (error) {
        console.error("Expected error caught:", error.message);
    }
}