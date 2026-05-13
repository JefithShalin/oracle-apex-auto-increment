$(document).ready(function () {
    let draggedValue   = null;
    let draggedColumn  = null;
    let startRowIndex  = null;
    let isNumeric      = false;

    function getRowIndex($row) {
        return $row.closest("tbody").find("tr").index($row);
    }

    $(document).on("mousedown", ".checkname", function (event) {
        let $cell      = $(this);
        let $row       = $cell.closest("tr");
        let ig$        = apex.region("my_ig").widget();
        let model      = ig$.interactiveGrid("getViews", "grid").model;
        let record     = model.getRecord($row[0].dataset.id);
        let columnIdx  = $cell.index();
        let view       = ig$.interactiveGrid("getViews", "grid");
        let config     = view.modelColumns;
        let columnName = Object.keys(config)[columnIdx];

        if (columnName) {
            let val       = model.getValue(record, columnName);
            draggedValue  = val;
            draggedColumn = columnName;
            startRowIndex = getRowIndex($row);
            isNumeric     = !isNaN(parseFloat(val)) && val !== "" && val !== null;
        }
        event.preventDefault();
    });

    $(document).on("mousemove", "tr", function () {
        if (draggedValue !== null && draggedColumn !== null) {
            let $row         = $(this);
            let ig$          = apex.region("my_ig").widget();
            let model        = ig$.interactiveGrid("getViews", "grid").model;
            let record       = model.getRecord($row[0].dataset.id);
            let currentIndex = getRowIndex($row);

            if (record) {
                let fillValue;
                if (isNumeric) {
                    let offset = currentIndex - startRowIndex;
                    fillValue  = parseFloat(draggedValue) + offset;
                } else {
                    fillValue = draggedValue;
                }
                model.setValue(record, draggedColumn, String(fillValue));
            }
        }
    });

    $(document).on("mouseup", function () {
        draggedValue  = null;
        draggedColumn = null;
        startRowIndex = null;
        isNumeric     = false;
    });
});
