function Resources() {
  return (
    <aside className="panel resource-panel" id="resources">
      <p className="section-kicker">RESOURCES</p>
      <h2>Useful links</h2>
      <p className="resource-intro">Keep these close while working through the project.</p>
      <div className="resource-list">
        <a className="resource-link" href="#">
          <span className="resource-number">01</span>
          <span>
            <strong>Course repository</strong>
            <small>Starter code and weekly tasks</small>
          </span>
        </a>
        <a className="resource-link" href="#">
          <span className="resource-number">02</span>
          <span>
            <strong>Reference notes</strong>
            <small>Quick examples and explanations</small>
          </span>
        </a>
        <a className="resource-link" href="#">
          <span className="resource-number">03</span>
          <span>
            <strong>Submission guide</strong>
            <small>Checklist before you submit</small>
          </span>
        </a>
      </div>
      <div className="tip-box">
        <strong>Tip</strong>
        <p>Use browser DevTools while migrating the page. Compare computed styles before and after each change.</p>
      </div>
    </aside>
  );
}

export default Resources;