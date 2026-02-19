import importlib.util
import pathlib
import sys

try:
    project_root = pathlib.Path(__file__).parents[2]
    main_path = project_root.joinpath('backend', 'main.py')
    spec = importlib.util.spec_from_file_location('backend_main', str(main_path))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    app = getattr(mod, 'app')
    routes = list(app.routes)
    for r in routes:
        try:
            print(repr(r.path), r.methods)
        except Exception:
            print('ROUTE_ERR', r)
except Exception as e:
    print('ERROR_IMPORT:', e)
