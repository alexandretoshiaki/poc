Draw.loadPlugin(function(ui) {
  mxUtils.alert('Custom plugin loaded');

  const graph = ui.editor.graph;

  graph.addListener(mxEvent.CELLS_ADDED, function(sender, evt) {
    const cells = evt.getProperty('cells') || [];

    const componentRoot = cells.find(function(cell) {
      return cell &&
        typeof cell.style === 'string' &&
        cell.style.indexOf('customComponentRoot=1') >= 0;
    });

    if (componentRoot) {
      mxUtils.alert('Custom component dropped');
      console.log('Detected component:', componentRoot);
      console.log('All added cells:', cells);
    }
  });
});