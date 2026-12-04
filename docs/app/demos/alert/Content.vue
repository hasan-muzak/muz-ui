<template>
  <MAlert description="Only a description." />
  <MAlert title="Only a title" />
  <MAlert title="Title and description" description="The icon and close button stay on the first line, however long the text gets. This one is long enough to wrap on most screens, so you can check that everything still lines up with the title." closable />
  <MAlert color="error" title="Two fields need attention">
    <ul>
      <li>Email is already in use. <a href="#content">Sign in instead</a></li>
      <li>Password needs at least 12 characters.</li>
    </ul>
  </MAlert>
</template>
